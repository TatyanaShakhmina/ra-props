import './App.css';
import Listing, { type ListingItem } from './components/Listing';
import jsonData from './data/etsy.json';

function App() {
    const items: ListingItem[] = jsonData as ListingItem[];

    return (
        <div className="container">
            <Listing items={items} />
        </div>
    );
}

export default App;