import { createContext, useState , useEffect} from "react";

const initialWidgets = [
  { name: "example", id: 1, url: "https://example.com/" },
  { name: "demoqua", id: 2, url: "https://demoqa.com/" },
  { name: "webdriver", id: 3, url: "https://webdriveruniversity.com/index.html" },
  { name: "widget 4", id: 4, url: "https://www.saucedemo.com/" },
];

export const WidgetContext = createContext();

export function WidgetContextProvider({ children }) {
  const [widgetList, setWidgetList] = useState(initialWidgets);
  const [scrollInterval, setscrollInterval] = useState(30);
  const [expandedWidgetId, setExpandedWidgetId] = useState(""); 


  const nextWidget = () => {
    const currentIndex = widgetList.findIndex((widget) => widget.id == expandedWidgetId)
    const widgetCount = widgetList.length
    const nextWidgetIndex = (currentIndex + 1) % widgetCount
    setExpandedWidgetId(widgetList[nextWidgetIndex].id)
  }

  const prevWidget = () => {
    const currentIndex = widgetList.findIndex((widget) => widget.id == expandedWidgetId)
    const widgetCount = widgetList.length
    const prevWidgetIndex = (currentIndex - 1 + widgetCount) % widgetCount
    setExpandedWidgetId(widgetList[prevWidgetIndex].id)
  }


  const onExpand = (widgetId) => {
      setExpandedWidgetId(widgetId)
  }
  
  


  return (
    <WidgetContext.Provider value={{ widgetList, setWidgetList, scrollInterval, setscrollInterval, expandedWidgetId, setExpandedWidgetId, nextWidget, prevWidget, onExpand}}>
      {children}
    </WidgetContext.Provider>
  );
}