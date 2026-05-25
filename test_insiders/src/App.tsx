import {BrowserRouter, Routes, Route} from 'react-router-dom';
import {Tabs} from './components/Tabs';
import {PageContent} from './components/PageContent';
import './index.css';

function App() {
    return (
        <BrowserRouter>
            <div className="app">
                <Tabs/>
                <main className="app__main">
                    <Routes>
                        <Route path="/*" element={<PageContent/>}/>
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
