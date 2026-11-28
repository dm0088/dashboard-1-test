import { useState, useContext } from "react";
import { WidgetContext } from "../../context/WidgetContext";

import { ChevronLeft, ChevronRight, Minimize, Expand } from "lucide-react";

import Button from "./../Button/Button"

import styles from "./Widget.module.css"
import clsx from "clsx";

function Widget({ widget, expandedWidgetId, nextWidget, prevWidget, onExpand}) {
  const isExpanded = widget.id === expandedWidgetId;
  const isHidden = Boolean(expandedWidgetId) && !isExpanded;
  return (
    
    < div
      className={clsx(
        styles.widget,
        isExpanded && styles.expandedWidget,
        isHidden && styles.hidden
      )}
    >
       {String(isExpanded)} 
      <iframe src={widget.url} />
      
      <div className={styles.controlButtons}>
        <Button
              style={{ display: !isExpanded && "none" }}
              onClick={prevWidget}
              icon={ChevronLeft}
              variant="primaryIcon"
              size="md"
              iconOnly
            />

        <Button
              style={{ display: !isExpanded && "none" }}
              onClick={nextWidget}
              icon={ChevronRight}
              variant="primaryIcon"
              size="md"
              iconOnly
            />

        <Button
          icon={isExpanded ? Minimize : Expand}
          variant="primaryIcon"
          size="md"
          iconOnly
          onClick={() => onExpand(isExpanded ? "" : widget.id)}
        />
      </div>

    </div >
  )
}

function Widgets() {
  const { widgetList, setWidgetList, expandedWidgetId, setExpandedWidgetId, nextWidget, prevWidget, onExpand } = useContext(WidgetContext);

  return (
    <div
      className={styles.widgets}
    >
      {widgetList.map((widget) => (
        <Widget
          key={widget.id}
          widget={widget}
          expandedWidgetId={expandedWidgetId}
          nextWidget={nextWidget}
          prevWidget={prevWidget}
          onExpand= {onExpand}
        />

      ))}
    </div>
  );
}

export default Widgets;
