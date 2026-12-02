import { useState } from "react";
import { Camera, Shapes } from "lucide-react";
import { PanelHeader, SegmentedControl } from "../ui/selectors";
import { UnsplashPanel } from "./UnsplashPanel";
import { IllustrationsPanel } from "./IllustrationsPanel";

type LibTab = "photos" | "illus";

/**
 * LibraryPanel — Unsplash photos and illustrations merged into one tool.
 * Same structure as the other panels: PanelHeader, shared SegmentedControl
 * tabs, then the active content below.
 */
export function LibraryPanel() {
  const [tab, setTab] = useState<LibTab>("photos");

  return (
    <div className="panel-content space-y-3.5">
      <PanelHeader
        kicker="Library"
        title="Photos & illustrations"
        description="Free Unsplash photos, hand-drawn highlights, characters and 3D icons."
        icon={Camera}
      />

      <SegmentedControl
        label="Library content"
        value={tab}
        onChange={setTab}
        options={[
          { value: "photos", label: "Photos", icon: Camera, title: "Unsplash photos" },
          {
            value: "illus",
            label: "Illustrations",
            icon: Shapes,
            title: "Highlights, characters & 3D icons",
          },
        ]}
      />

      {tab === "photos" ? <UnsplashPanel embedded /> : <IllustrationsPanel embedded />}
    </div>
  );
}

export default LibraryPanel;
