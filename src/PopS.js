import Chip from "@mui/material/Chip";
import CheckIcon from "@mui/icons-material/Check";

export default function Pops({ ch , title}) {
  if (ch) {
    return (
      <Chip
        label={title}
        color="success"
        variant="filled"
        icon={<CheckIcon />}
        sx={{
          position: "absolute",
          bottom: "10px",
          left: "10px ",
          fontSize: "18px",
        }}
      />
    );
  }
}
