import React, { Component } from "react";
import "./App.css";
import * as d3 from "d3"

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {wordFrequency:[], forceAnimate: false, lastText: ""};
  }
  componentDidMount() {
    this.renderChart();
  }

  componentDidUpdate() {
    this.renderChart();
  }

  getWordFrequency = (text) => {
    const stopWords = new Set(["the", "and", "a", "an", "in", "on", "at", "for", "with", "about", "as", "by", "to", "of", "from", "that", "which", "who", "whom", "this", "these", "those", "it", "its", "they", "their", "them", "we", "our", "ours", "you", "your", "yours", "he", "him", "his", "she", "her", "hers", "it", "its", "we", "us", "our", "ours", "they", "them", "theirs", "I", "me", "my", "myself", "you", "your", "yourself", "yourselves", "was", "were", "is", "am", "are", "be", "been", "being", "have", "has", "had", "having", "do", "does", "did", "doing", "a", "an", "the", "as", "if", "each", "how", "which", "who", "whom", "what", "this", "these", "those", "that", "with", "without", "through", "over", "under", "above", "below", "between", "among", "during", "before", "after", "until", "while", "of", "for", "on", "off", "out", "in", "into", "by", "about", "against", "with", "amongst", "throughout", "despite", "towards", "upon", "isn't", "aren't", "wasn't", "weren't", "haven't", "hasn't", "hadn't", "doesn't", "didn't", "don't", "doesn't", "didn't", "won't", "wouldn't", "can't", "couldn't", "shouldn't", "mustn't", "needn't", "daren't", "hasn't", "haven't", "hadn't"]);
    const words = text.toLowerCase().replace(/[.,/#!$%^&*;:{}=_`~()]/g, "").replace(/\s{2,}/g, " ").split(" ");
    const filteredWords = words.filter(word => !stopWords.has(word));
    return Object.entries(filteredWords.reduce((freq, word) => {
      freq[word] = (freq[word] || 0) + 1;
      return freq;
    }, {}));
  }


  renderChart() {
    const top5 = [...this.state.wordFrequency]
      .sort((a,b)=>b[1]-a[1])
      .slice(0,5);
    
    if (top5.length === 0) return;
    
    const svg = d3.select(".svg_parent");
    const width = 1000;
    const height = 400;
    
    svg.attr("width", width).attr("height", height);
    
    const maxFreq = d3.max(top5, d => d[1]);
    const minFreq = d3.min(top5, d => d[1]);
    
    const fontSizeScale = d3.scaleLinear()
      .domain([minFreq, maxFreq])
      .range([20, 80]);
    
    const sizes = top5.map(d => fontSizeScale(d[1]));
    
    const padding = 150;
    const totalWidth = width - (2 * padding);
    const spacing = totalWidth / (top5.length - 1);
    
    const xPositions = top5.map((d, i) => padding + (i * spacing));
    const yPosition = height / 2;
    
    const texts = svg.selectAll("text.word")
      .data(top5, d => d[0])
      .join(
        enter => enter
          .append("text")
          .attr("class", "word")
          .attr("text-anchor", "middle")
          .attr("dominant-baseline", "middle")
          .style("fill", "black")
          .style("font-family", "Arial, sans-serif")
          .style("font-weight", "bold")
          .text(d => d[0])
          .attr("x", (d, i) => xPositions[i])
          .attr("y", yPosition)
          .attr("font-size", 0)
          .attr("opacity", 0)
          .call(enter => enter.transition().duration(2000)
            .attr("opacity", 1)
            .attr("font-size", (d, i) => sizes[i])),
        
        update => update
          .call(update => update.transition().duration(2000)
            .attr("x", (d, i) => xPositions[i])
            .attr("y", yPosition)
            .attr("font-size", (d, i) => sizes[i])),
        
        exit => exit
          .call(exit => exit.transition().duration(1000)
            .attr("font-size", 0)
            .attr("opacity", 0)
            .remove())
      );
    
    if (this.state.forceAnimate) {
      texts.interrupt()
        .attr("opacity", 0)
        .attr("font-size", 0)
        .transition().duration(2000)
          .attr("opacity", 1)
          .attr("font-size", (d, i) => sizes[i]);
      
      this.setState({ forceAnimate: false });
    }
  }

  render() {
    return (
      <div className="parent">
        <div className="child1" style={{width: 1000 }}>
        <textarea type="text" id="input_field" style={{ height: 150, width: 1000 }}/>
          <button type="submit" value="Generate Matrix" style={{ marginTop: 10, height: 40, width: 1000 }} onClick={() => {
                var input_data = document.getElementById("input_field").value
                const isSameText = input_data === this.state.lastText;
                this.setState({
                  wordFrequency:this.getWordFrequency(input_data), 
                  forceAnimate: isSameText,
                  lastText: input_data
                })
              }}
            > Generate WordCloud</button>
        </div>
        <div className="child2"><svg className="svg_parent"></svg></div>
      </div>
    );
  }
}

export default App;
