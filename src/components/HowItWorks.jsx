function HowItWorks() {
  return (
    <div className="paper">
    <h2 className="paper-title">How HomeShift works</h2>
    <ol className="steps">
      <li><span>Add a house:</span>Enter the address, an optional name, and the number of beds and baths.</li>
      <li><span>Add rooms:</span>Measure each wall from corner to corner, using the frame walls only (skip counters and cabinets).</li>
      <li><span>Add built-ins:</span>Place the windows, doors, and anything that stays put, like counters, sinks, tubs, and the fridge. Lock them so they don't move.</li>
      <li><span>Arrange furniture:</span>Rearrange to your heart's content, try every layout you can dream up, no muscles needed.  <span className="heart">♥</span></li>
    </ol>
    </div>
  );
}

export default HowItWorks;