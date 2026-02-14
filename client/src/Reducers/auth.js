//when ever we dispatch and when ever we return the object
//the object is passed to actions
//actions={ type: "AUTH", data }
//data: { user: "JohnDoe", token: "abc123",email:"nithin@2003" }
const authReducer = (state = { data: null }, actions) => {
  switch (actions.type) {
    case "AUTH":
      localStorage.setItem("Profile", JSON.stringify({ ...actions.data }));
      return { ...state, data: actions?.data };
    default:
      return state;
  }
};

export default authReducer;
