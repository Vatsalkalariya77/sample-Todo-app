import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

const Todo = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;
    setTodos([...todos, task]);
    setTask("");
  };

  const deleteTask = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <Box
      sx={{
        minHeight: "100vh", 
        display: "flex",
        justifyContent: "center",
        alignItems: "center", 
        backgroundColor: "#f5f5f5",
      }}
    >
      <Box
        sx={{
          width: "90%",
          maxWidth: 400,
          bgcolor: "white",
          p: 3,
          borderRadius: 2,
          boxShadow: 3,
          textAlign: "center",
        }}
      >
        <Typography variant="h5" gutterBottom>
          📝 Todo App
        </Typography>

        <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
          <TextField
            label="Add Task"
            variant="outlined"
            size="small"
            fullWidth
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <Button variant="contained" onClick={addTask}>
            Add
          </Button>
        </Box>

        <List>
          {todos.map((t, i) => (
            <ListItem
              key={i}
              secondaryAction={
                <IconButton edge="end" color="error" onClick={() => deleteTask(i)}>
                  <DeleteIcon />
                </IconButton>
              }
            >
              <ListItemText primary={t} />
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );
};

export default Todo;
