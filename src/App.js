// function App() {
//   return (
//     <div>
//       <h1> smart Grocery Recommendation App</h1>
//     </div>
//   );
// }
// export default App;
// import Header from "./components/Header";

// function App() {
//   return (
//     <div>
//       <Header />
//     </div>
//   );
// } 
// export default App;
import "./App.css";
import dummyData from "./data/dummyData";
import { useState } from "react";
import Header from "./components/Header";

function App() {
  const [items, setItems] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const itemIcons = {
    bread: "🍞",
    butter: "🧈",
    jam: "🍓",
    eggs: "🥚",
    milk: "🥛",
    rice: "🍚",
    dal: "🍲",
    oil: "🛢️"
  };


  const handleRecommend = () => {
    setRecommendations([]);
    setSearched(true);
    setLoading(true);   
  
    setTimeout(() => {
      const inputItems = items.toLowerCase().split(",");
      let result = [];
  
      inputItems.forEach((item) => {
        if (dummyData[item.trim()]) {
          result = [...result, ...dummyData[item.trim()]];
        }
      });
  
      setRecommendations([...new Set(result)]);
      setLoading(false);  
      setItems("");
    }, 1000);  
  };

  return (
    <div className="app-container">
      <Header />
      <h1 className="title">Smart Grocery Recommendation</h1>

      <form
        className="search-box"
        onSubmit={(e) => {
          e.preventDefault();
          handleRecommend();
        }}
      >
        <input
          type="text"
          placeholder="Enter items (milk, bread, etc.)"
          value={items}
          onChange={(e) => setItems(e.target.value)}
          className="search-input"
        />

        <button type="submit" className="search-button">
          Recommend
        </button>
      </form>

      <div className="results-section">
        {loading && <p className="message">Finding best matches...</p>}

        {recommendations.length > 0 && (
          <>
            <h3 className="results-title">Recommended Items</h3>
            <div className="card-container">
              {recommendations.map((item, index) => (
                <div key={index} className="result-card">
                  {itemIcons[item] || "🛒"} {item}
                </div>
              ))}
            </div>
          </>
        )}

        {searched && !loading && recommendations.length === 0 && (
          <p className="message">No recommendations found.</p>
        )}
      </div>
    </div>
  );
}

export default App;