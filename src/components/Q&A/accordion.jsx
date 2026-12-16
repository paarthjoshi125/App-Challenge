import "./style.css";
import { useState } from "react";

export default function QA() {
  const [isClicked1, setIsClicked1] = useState(false);
  const handle_click1 = (event) => {
    setIsClicked1(!isClicked1);
    console.log("check", event.target);
  };
  const [isClicked2, setIsClicked2] = useState(false);
  const handle_click2 = (event) => {
    setIsClicked2(!isClicked2);
    console.log("check", event.target);
  };
  const [isClicked3, setIsClicked3] = useState(false);
  const handle_click3 = (event) => {
    setIsClicked3(!isClicked3);
    console.log("check", event.target);
  };
  const [isClicked4, setIsClicked4] = useState(false);
  const handle_click4 = (event) => {
    setIsClicked4(!isClicked4);
    console.log("check", event.target);
  };
  const [isClicked5, setIsClicked5] = useState(false);
  const handle_click5 = (event) => {
    setIsClicked5(!isClicked5);
    console.log("check", event.target);
  };
  return (
    <div class="questions">
      <h2>Common Questions</h2>
      <button class="accordion" onClick={handle_click1}>
        What is the difference between upcycling and recycling?
      </button>
      {isClicked1 && (
        <div class="panel">
          <p>
            Both processes turn old, used materials into a new, purposeful
            products. However, recycling requires the materials to be broken
            down whereas upcycling doesn't.{" "}
          </p>
        </div>
      )}

      <button class="accordion" onClick={handle_click2}>
        What are the benefits of upcycling and recycling?
      </button>
      {isClicked2 && (
        <div class="panel">
          <p>
            Some benefits include saving money, less waste, less pollution and
            supporting local buisnesses.
          </p>
        </div>
      )}
      <button class="accordion" onClick={handle_click3}>
        What materials and items are best to recycle?
      </button>
      {isClicked3 && (
        <div class="panel">
          <p>
            The best materials and items to recycle are aluminum / steel cans,
            clean paper, flattened cardboard and select plastics.
          </p>
        </div>
      )}
      <button class="accordion" onClick={handle_click4}>
        What materials and items are best to upcycle?
      </button>
      {isClicked4 && (
        <div class="panel">
          <p>
            The best materials and items to upcycle are glass jars / bottles,
            cardboard boxes, old clothing and metal cans.
          </p>
        </div>
      )}
      <button class="accordion" onClick={handle_click5}>
        What can I make with upcycling?
      </button>
      {isClicked5 && (
        <div class="panel">
          <p>
            You can make anything from plant pots to bags.
          </p>
        </div>
      )}
    </div>
  );
}
