import React from "react";
import type { GlobalContextValue } from "../types";

// The other values are given by AppContext, which wraps the whole application.
const GlobalContext = React.createContext({ user: null, region: null } as unknown as GlobalContextValue)
export default GlobalContext
