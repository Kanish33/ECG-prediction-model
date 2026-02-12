import numpy as np
import pandas as pd
import wfdb
from scipy.signal import butter, lfilter
from pathlib import Path

class PTBXLDataLoader:
    def __init__(self, base_dir, sampling_rate=100, download_if_missing=False):
        self.base_dir = Path(base_dir)
        self.sampling_rate = sampling_rate
        self.download_if_missing = download_if_missing
        self.metadata = self._load_metadata()
    
    def _load_metadata(self):
        path = self.base_dir / "ptbxl_database.xlsx"
        return pd.read_excel(path, index_col=0)
    
    def load_raw_data(self):
        raw_data = {}
        for rid in self.metadata.index:
            file_path = self.base_dir / self.metadata.loc[rid, "filename_hr"]
            record = wfdb.rdsamp(str(file_path))
            raw_data[rid] = record[0]  # ECG signal
        return raw_data
    
    def apply_filters(self, lowcut=0.5, highcut=40, order=5):
        def butter_bandpass_filter(data, lowcut, highcut, fs, order=5):
            nyquist = 0.5 * fs
            low = lowcut / nyquist
            high = highcut / nyquist
            b, a = butter(order, [low, high], btype='band')
            return lfilter(b, a, data, axis=0)
        
        print("Filtering ECG signals...")
        filtered_data = {rid: butter_bandpass_filter(sig, lowcut, highcut, self.sampling_rate, order)
                         for rid, sig in self.raw_data.items()}
        return filtered_data
    
    def get_train_test_split(self, fold=10):
        train_ids = self.metadata[self.metadata.strat_fold != fold].index.tolist()
        test_ids = self.metadata[self.metadata.strat_fold == fold].index.tolist()
        return train_ids, test_ids
    
    def convert_to_numpy(self, ids, label_level='superclass'):
        X = np.array([self.raw_data[rid] for rid in ids])
        y = self.metadata.loc[ids, label_level].values
        class_labels = np.unique(y)
        return X, y, class_labels
    
    def save_processed_data(self, filename):
        np.savez_compressed(filename, metadata=self.metadata)
        print(f"Data saved to {filename}")
    
    def visualize_example(self, rid=None):
        import matplotlib.pyplot as plt
        if rid is None:
            rid = np.random.choice(list(self.raw_data.keys()))
        plt.plot(self.raw_data[rid])
        plt.title(f"Example ECG Signal - Record {rid}")
        plt.show()
