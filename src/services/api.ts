const handleResponse = async (res: Response) => {
    if (!res.ok) throw new Error('API hatası');
    return res.json();
  };
  
  export const getApi = (url: string) => fetch(url).then(handleResponse);
  
  export const postApi = (url: string, data: any) => 
    fetch(url, { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' } }).then(handleResponse);
  
  export const putApi = (url: string, data: any) => 
    fetch(url, { method: 'PUT', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' } }).then(handleResponse);
  
  export const deleteApi = (url: string) => 
    fetch(url, { method: 'DELETE' }).then(handleResponse);