import { v4 as uuidv4 } from "uuid";

export default function Doaction(currentstate, action) {
  switch (action.type) {
    case "added": {
      const newTask = {
        id: uuidv4(),
        title: action.payload,
        details: "",
        isCompeted: false,
      };
      const updatedtasks = [...currentstate, newTask];
      window.localStorage.setItem("tasks", JSON.stringify(updatedtasks));
      return updatedtasks;
    }
    case "deleted": {
      const newT = currentstate.filter((t) => {
        return t.id !== action.payload;
      });
      window.localStorage.setItem("tasks", JSON.stringify(newT));
      return newT;
    }
    case "edited": {
      let newData = currentstate.map((t) => {
        if (t.id === action.payload.id) {
          return {
            ...t,
            title: action.payload.title,
            details: action.payload.details,
          };
        } else {
          return t;
        }
      });
      window.localStorage.setItem("tasks", JSON.stringify(newData));
      return newData;
    }
    case "check": {
      let newCheck = currentstate.map((t) => {
        if (t.id === action.payload) {
          const updateTasks = {...t , isCompeted : !t.isCompeted} ;
          return updateTasks ;
        }
        return t;
      });
      window.localStorage.setItem("tasks", JSON.stringify(newCheck));
      return newCheck;
    }
    case "localstorage": {
      const first = JSON.parse(window.localStorage.getItem("tasks")) ?? [];
      return first;
    }
    default: {
      throw Error("Unkown Action" + action.type);
    }
  }
}