import pandas as pd
import numpy as np

csv_path = 'static/dataset/dataseturl.csv'

# Load into DataFrame
df_raw = pd.read_csv(csv_path, header=None, usecols=[0])
df_raw.drop([0], inplace=True)

# Random Sampling
rnd_state = np.random.randint(1000)
df = df_raw.sample(n=100, random_state=rnd_state,ignore_index=True)
df.head()

class UrlFeatureExtract:
    def __init__(self, url):
        self.url = str(url)
        
    def run(self):
        # Returns a dictionary of simple features for the URL
        return {
            "url_length": len(self.url),
            "has_https": 1 if "https://" in self.url else 0,
            "has_www": 1 if "www." in self.url else 0,
            "num_digits": sum(c.isdigit() for c in self.url),
            "num_special_chars": sum(not c.isalnum() for c in self.url)
        }

# Extract Columns & Create Blank DataFrame (Feature Extraction)
cols = UrlFeatureExtract("").run().keys()
df_feat = pd.DataFrame(columns = cols)

# Extract Features
t = []

df_flat = df.to_numpy().flatten()
for i in df_flat:
  temp = UrlFeatureExtract(i).run()
  t.append(temp)

# Use pd.concat instead of df.append() to avoid deprecation errors
df_feat = pd.concat([df_feat, pd.DataFrame(t)], ignore_index=True)
df_feat = df_feat.join(df[0])
df_feat.rename(columns={0:'urls'}, inplace=True)
dat=df_feat.head()

print(dat)
