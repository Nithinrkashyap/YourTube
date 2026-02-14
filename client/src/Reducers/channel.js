const chanelreducer = (states = [], action) => {
  switch (action.type) {
    case "UPDATE_DATA":
      //& we have to return an array of states
      return states.map((state) =>
        state._id === action.payload._id ? action.payload : state
      );

    case "FETCH_CHANNELS":
      return action.payload;

    default:
      return states;
  }
};
export default chanelreducer;
