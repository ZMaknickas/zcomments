import { BrowserRouter, Route, Routes } from 'react-router';
import { Home } from '../src/pages/Home'
import { Form } from '../src/pages/Form'
import { PublicLayout } from '../src/templates/PublicLayout';

export function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route element={<PublicLayout/>}>
        <Route path='/' index element={<Home />} />
        <Route path='/form' index element={<Form />} />
      </Route>
    </Routes>
    </BrowserRouter>
  );
}
