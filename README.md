# Word Cloud Generator

A dynamic word cloud generator built with React and D3.js that visualizes word frequency from user-inputted text.

## Features

- **Dynamic Word Cloud**: Displays the top 5 most frequent words from input text
- **Animated Transitions**: Smooth animations for font size and position changes
- **Responsive Design**: Clean, modern interface with proper scaling
- **Real-time Updates**: Word cloud updates automatically when text changes

## How to Use

1. Open `index.html` in your web browser
2. Enter text in the textarea
3. Click "Generate WordCloud" to create the visualization
4. Watch as words animate based on their frequency

## Test Cases

### Sample Text 1 (Font Size Animation)
```
The streets were filled with people, people walking, people talking, people laughing, people in a hurry. Everyone seemed to be in a rush, moving quickly from one place to another. The city was alive with activity, with people everywhere you looked. The noise of the city was constant, with cars honking, people chatting, and footsteps echoing through the streets. It was a city full of people, a city where life never stopped.
```

### Sample Text 2 (Position and Font Size Animation)
```
The streets stretched endlessly, weaving through the heart of the city, connecting neighborhoods in a seamless flow. In every corner of the city, there was something happening, whether it was the vibrant market stalls or the quiet parks hidden amidst the urban landscape. The city skyline towered above, a reminder of the ambition and drive that defined the city. As night fell, the lights of the city illuminated the streets, casting a glow that reminded everyone just how alive the city truly was.
```

## Technical Implementation

- **React**: Component-based architecture with hooks
- **D3.js**: Data visualization and animations
- **Scaling**: Uses `d3.scaleLinear()` for font size and position scaling
- **Animations**: Smooth transitions for font size and position changes
- **Stop Words**: Filters out common words for better visualization

## Files

- `App.js`: Main React component (class-based version)
- `index.html`: Standalone HTML file with React and D3.js
- `App.css`: Styling for the application
- `package.json`: Dependencies and scripts
