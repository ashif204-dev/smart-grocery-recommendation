function Header({ items, setItems, handleRecommend }) {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Smart Grocery Recommendation App</h1>

      <input
  type="text"
  placeholder="Enter items (milk, bread...)"
  value={items}
  onChange={(e) => setItems(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      handleRecommend();
    }
  }}
  style={{ padding: "10px", width: "300px", marginRight: "10px" }}
/>

      <button
        onClick={handleRecommend}
        style={{
          padding: "10px 20px",
          backgroundColor: "green",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Recommend
      </button>
    </div>
  );
}

export default Header;