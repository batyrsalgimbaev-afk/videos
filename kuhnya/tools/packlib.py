import gzip,struct,json,numpy as np
T={'Uint32Array':'<u4','Uint16Array':'<u2','Uint8Array':'u1','Float32Array':'<f4','Int16Array':'<i2'}
def load(f):
    b=gzip.decompress(open(f,'rb').read()); n=struct.unpack('<I',b[4:8])[0]; h=json.loads(b[8:8+n].decode().rstrip('\0 ')) 
    s=8+n; s0=(s+3)//4*4
    return h['meta'],{a['name']:np.frombuffer(b,T[a['type']],a['length'],s0+a['offset']) for a in h['arrays']}
