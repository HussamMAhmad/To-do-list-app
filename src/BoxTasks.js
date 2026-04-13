import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import Task from "./Task";
import { useState, useEffect, useMemo, useContext } from "react";
import { Coninput } from "./context/coninput";
import { Tostshow } from "./context/Tost";
import SureDel from "./SureDel";

export default function BoxTasks() {
  const [inputvalue, setinputvalue] = useState("");
  const [dialogdata, setdialogdata] = useState("");
  const { tasks, dispatch } = useContext(Coninput);
  const [visibleEdit, setvisibleEdit] = useState(false);
  const [visibleDelete, setvisibleDelete] = useState(false);
  const [complete, setcomplete] = useState("all");
  const tosts = useContext(Tostshow);
  
  useEffect(() => {
    dispatch({ type: "localstorage" });
  },[dispatch]);

  const completed = useMemo(() => {
    return tasks.filter((t) => {
      return t.isCompeted;
    });
  }, [tasks]);

  const uncompleted = useMemo(() => {
    return tasks.filter((t) => {
      return !t.isCompeted;
    });
  }, [tasks]);

  let jsxapp = tasks;
  if (complete === "completed") {
    jsxapp = completed;
  } else if (complete === "uncompleted") {
    jsxapp = uncompleted;
  }

  // show edite
  function ShowEdit(volt) {
    if (visibleEdit) {
      setvisibleEdit(false);
    } else {
      setvisibleEdit(true);
      setdialogdata(volt);
    }
  }
  // show delete
  function ShowDelete(volt) {
    if (visibleDelete) {
      setvisibleDelete(false);
    } else {
      setdialogdata(volt);
      setvisibleDelete(true);
    }
  }
  // delete tasks
  function handlDelete() {
    dispatch({ type: "deleted", payload: dialogdata.id });
    ShowDelete();
    tosts("deleted succses");
  }
  // edit
  function Edit() {
    dispatch({ type: "edited", payload: dialogdata });
    ShowEdit();
    tosts("Edit succses");
  }
  // add tasks
  function Addtask() {
    dispatch({ type: "added", payload: inputvalue });
    setinputvalue("");
    tosts("Added sucsess");
  }
  return (
    <>
      <Box
        component="section"
        sx={{
          boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
          width: "90%",
          borderRadius: "6px",
          position: "relative",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          backgroundColor: "secondary.main",
          padding: "20px",
          color: "primary.contrastText",
          maxHeight: "80vh",
          overflow: "auto",
        }}
      >
        <Stack
          sx={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h1>My Tasks</h1>
          <ToggleButtonGroup
            color="primary"
            sx={{ backgroundColor: "#ffffff" }}
            value={complete}
            exclusive
            onChange={(e) => {
              setcomplete(e.target.value);
            }}
          >
            <ToggleButton
              value="all"
              sx={{ fontSize: "14px", fontWeight: "900" }}
            >
              All
            </ToggleButton>
            <ToggleButton
              value="completed"
              sx={{ fontSize: "14px", fontWeight: "900" }}
            >
              Completed
            </ToggleButton>
            <ToggleButton
              value="uncompleted"
              sx={{ fontSize: "14px", fontWeight: "900" }}
            >
              UnCompleted
            </ToggleButton>
          </ToggleButtonGroup>
        </Stack>
        {jsxapp.map((t) => {
          return (
            <Task key={t.id} showE={ShowEdit} showC={ShowDelete} volt={t} />
          );
        })}
        <Box
          component="section"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mt: "40px",
            gap: "10px",
          }}
        >
          <Button
            variant="contained"
            onClick={Addtask}
            disabled={inputvalue <= 0 ? true : false}
          >
            Add
          </Button>
          <TextField
            id="outlined-suffix-shrink"
            label="Title Task"
            variant="outlined"
            value={inputvalue}
            onChange={(e) => {
              setinputvalue(e.target.value);
            }}
            sx={{
              width: "100%",
            }}
          />
        </Box>
      </Box>
      {/* delete tasks */}
      <SureDel
        visible={visibleDelete}
        handlshow={ShowDelete}
        dt={handlDelete}
      />
      {/* update tasks */}
      <Dialog
        open={visibleEdit}
        onClose={ShowEdit}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle
          id="alert-dialog-title"
          sx={{ backgroundColor: "primary.light", color: "primary.dark" }}
        >
          {"Edit Task :"}
        </DialogTitle>
        <DialogContent sx={{ backgroundColor: "primary.light" }}>
          <TextField
            id="Title"
            label="Title"
            variant="standard"
            fullWidth
            sx={{ mb: "20px" }}
            value={dialogdata.title}
            onChange={(e) => {
              setdialogdata({ ...dialogdata, title: e.target.value });
            }}
          />
          <TextField
            id="Details"
            label="Details"
            variant="standard"
            fullWidth
            sx={{ mb: "20px" }}
            value={dialogdata.details}
            onChange={(e) => {
              setdialogdata({ ...dialogdata, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions sx={{ backgroundColor: "primary.light" }}>
          <Button onClick={Edit}>Edit</Button>
          <Button onClick={ShowEdit}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
