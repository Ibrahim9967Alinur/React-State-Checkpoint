import React, { Component } from "react";

class App extends Component {
  constructor() {
    super();
    this.state = {
      person: {
        fullName: "Ibrahim Alinur",
        bio: "A passionate frontend developer who loves React.",
        imgSrc: "data:image/jpeg;base64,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",
        profession: "Frontend Developer",
      },
      shows: false,
      timeSinceMount: 0,
    };
    this.timer = null;
  }

  // Lifecycle method - runs when component mounts
  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  }

  // Lifecycle method - clean up timer when unmounting
  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h1>React Class Component with State</h1>
        <p>Time since mount: {timeSinceMount} seconds</p>
        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 20px",
            margin: "10px",
            background: "#007BFF",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={{ marginTop: "20px" }}>
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{ borderRadius: "50%", width: "150px" }}
            />
            <h2>{person.fullName}</h2>
            <h4>{person.profession}</h4>
            <p>{person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;
// This code defines a React class component that displays a profile with a toggle button to show or hide the profile details.
// It also tracks the time since the component was mounted using a timer that updates every second.