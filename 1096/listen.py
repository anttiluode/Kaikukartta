import numpy as np
from scipy.signal import find_peaks
def listen(width,skew,threshold=1e-6):
    peaks=find_peaks(width,prominence=.001)[0]
    hits=np.flatnonzero(abs(skew)>threshold)
    if not len(hits) or len(peaks)<2 or hits[0]<peaks[0] or hits[0]>peaks[-1]:return None
    return float(np.interp(hits[0],peaks,np.arange(len(peaks))))
def calibrate(records):
    x,y=records
    slope=(y[1]-x[1])/(y[0]-x[0])
    return slope,x[1]-slope*x[0]
if __name__=='__main__':
    from trials import cases,setup
    for i,c in enumerate(cases):
        try:z=np.load('cache/%d.npz'%i)['z']
        except FileNotFoundError:continue
        print(i,c[0],round(c[1]/z[0,0],3),round(listen(*z[:2]) or 0,3),round(abs(z[1]).max(),8),round(abs(z[3]).max(),6))
