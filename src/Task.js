import Box from "@mui/material/Box";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckIcon from "@mui/icons-material/Check";
import Typography from "@mui/material/Typography";
import { useContext } from "react";
import { Coninput } from "./context/coninput";
import { Tostshow } from "./context/Tost";

export default function Task({ volt , showC , showE}) {
  const { tasks, dispatch } = useContext(Coninput);
  const tosts = useContext(Tostshow); 
  function handleCheck() {
    dispatch({type : "check", payload :volt.id })
    // let newCheck = tasks.map((t) => {
    //   if (t.id === volt.id) {
    //     t.isCompeted = !t.isCompeted;
    //   };
    //   return t;
    // });
    // settasks(newCheck);
    // window.localStorage.setItem("tasks", JSON.stringify(newCheck));
    tosts("checked");
  };
  return (
    <>
      <Box
        sx={{
          mt: "30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "primary.main",
          padding: "10px",
          borderRadius: "6px",
          boxShadow: "rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px",
        }}
      >
        <Box>
          <Typography variant="h6">{volt.title}</Typography>
          <Typography variant="subtitle1">
            {volt.details}
            {""}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "center", gap: "10px" }}>
          <EditIcon
            fontSize="large"
            sx={{
              color: "#2962ff",
              backgroundColor: "#ffffff",
              borderRadius: "50%",
              border: "3px solid #2962ff",
              padding: "4px",
              cursor: "pointer",
            }}
            onClick={() => {
              showE(volt);
            }}
          />
          <DeleteIcon
            onClick={() => {
              showC(volt); 
            }}
            fontSize="large"
            sx={{
              color: "#f44336",
              backgroundColor: "#ffffff",
              borderRadius: "50%",
              border: "3px solid #f44336",
              padding: "4px",
              cursor: "pointer",
            }}
          />
          <CheckIcon
            fontSize="large"
            sx={{
              color: volt.isCompeted ? "#ffffff" : "#00c853",
              backgroundColor: volt.isCompeted ? "#00c853" : "#ffffff",
              borderRadius: "50%",
              border: "3px solid #00c853",
              padding: "4px",
              cursor: "pointer",
              transition: "all .3s",
            }}
            onClick={() => {
              handleCheck(volt.id);
            }}
          />
        </Box>
      </Box>
    </>
  );
}
