import { useState } from 'react'
import { useEffect } from 'react'
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

import './App.css'
import AddBook from './Addbook';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

ModuleRegistry.registerModules([AllCommunityModule]);
function App() {
    const [books, setBooks] = useState([]);
  useEffect(() => {
    fetchItems();
  }, [])

    // Add keys to the book objects
  const addKeys = (data) => {
    const keys = Object.keys(data);
    const valueKeys = Object.values(data).map((item, index) => 
    Object.defineProperty(item, 'id', {value: keys[index]}));
    setBooks(valueKeys);
  }

  const fetchItems = () => {
    fetch('https://bookstore-c9a29-default-rtdb.firebaseio.com/books.json')
    .then(response => response.json())
    .then(data => addKeys(data)) 
    .catch(err => console.error(err))
  }
    const addBook = (newBook) => {
    fetch('https://bookstore-c9a29-default-rtdb.firebaseio.com/books.json',
    {
      method: 'POST',
      body: JSON.stringify(newBook)
    })
    .then(response => fetchItems())
    .catch(err => console.error(err))
  }
  const deleteBook = (id) => {
    fetch(`https://bookstore-c9a29-default-rtdb.firebaseio.com/books/${id}.json`,
    {
      method: 'DELETE'
    })
    .then(response => fetchItems())
    .catch(err => console.error(err))
  }
  const [colDefs, setColDefs] = useState([
    { field: 'author', sortable: true, filter: true},
    { field: 'isbn', sortable: true, filter: true},
    { field: 'price', sortable: true, filter: true},
  { field: 'title', sortable: true, filter: true},
    { field: 'year', sortable: true, filter: true} ,
       { 
      headerName: '',
      field: 'id',
      width: 100,
      cellRenderer: params => 
      <IconButton onClick={() => deleteBook(params.value)} size="small" color="error">
        <DeleteIcon />
      </IconButton> 
    }
  ]);

  return (
    <><AppBar position="static">
        <Toolbar>
          <Typography variant="h5">
            Bookstore
          </Typography>
        </Toolbar>
      </AppBar> 
      <AddBook addBook={addBook}/>
       <div style={{ height: 500, width: 800 }}> 
            <AgGridReact 
              rowData={books}
              columnDefs={colDefs}
            />
          </div>
    </>
  )
}

export default App
