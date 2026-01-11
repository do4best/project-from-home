import React, {createContext, useContext, useEffect, useState} from 'react';
import {Container, Typography} from "@mui/material";
import Button from "@mui/material/Button";

const ThemeContext = createContext("");

const Headlines = () => {
    const theme = useContext(ThemeContext);
    useEffect(() => {
        // Update the body style whenever the theme changes
        document.body.style.backgroundColor = theme === "light" ? "#ffffff" : "#121212";
        // Optional: Clean up if the component unmounts
        return () => {
            document.body.style.backgroundColor = null;
        };
    }, [theme]);
    return (
       <></>
    )
}

const ContextComponent = () => {
    const [theme, setTheme] = useState("light");
    return (
        <>
            <ThemeContext.Provider value={theme}>
                <Container sx={{
                    bgcolor: theme === 'light' ? '#fff' : '#121212',
                    height: '100vh',
                    transition: '0.3s' // Add a smooth transition!
                }}>
                    <Typography variant="h1" color={"primary"}>Hello Friend</Typography>
                <Button color={"success"} variant={"outlined"} onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
                    Toggle it
                </Button>
                <Headlines/>
                </Container>
            </ThemeContext.Provider>
        </>
    )
}
function MainThemeContext() {
    return (
        <>


                <ContextComponent/>


        </>
    );
}

export default MainThemeContext;