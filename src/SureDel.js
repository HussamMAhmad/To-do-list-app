
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export default function SureDel({ visible, handlshow, dt }) {
  if (visible) {
    return (
      <Dialog
        open={visible}
        onClose={handlshow}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle
          id="alert-dialog-title"
          sx={{ backgroundColor: "primary.light" , color: "primary.dark"}}
        >
          {"Are you sure about delete this task?"}
        </DialogTitle>
        <DialogContent sx={{ backgroundColor: "primary.light" , color: "primary.dark"}}>
          <DialogContentText id="alert-dialog-description">
            You can't undo from delete if you chose button : (delete)
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ backgroundColor: "primary.light" }}>
          <Button onClick={dt}>yes,Delete</Button>
          <Button onClick={handlshow} autoFocus>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    );
  }
}
