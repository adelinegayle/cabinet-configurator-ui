import { useEffect, useRef } from 'react';
import {
  ArcRotateCamera,
  Color3,
  Engine,
  HemisphericLight,
  MeshBuilder,
  Scene,
  StandardMaterial,
  Vector3,
} from '@babylonjs/core';
import type { CabinetPart } from '../types/cabinet';

interface CabinetSceneProps {
  parts: CabinetPart[];
}

// 3D Rendering Configuration Constants
/** Background color (light gray) */
const SCENE_BG_COLOR = { r: 0.96, g: 0.97, b: 0.98, a: 1 };

// Camera configuration
/** Initial camera angle (radians) */
const CAMERA_ALPHA = -Math.PI / 2;
/** Initial camera elevation (radians) */
const CAMERA_BETA = Math.PI / 2.5;
/** Initial camera distance from origin */
const CAMERA_DISTANCE = 8;
/** Camera target position */
const CAMERA_TARGET = new Vector3(0, 0.8, 0);

// Lighting configuration
/** Light intensity multiplier */
const LIGHT_INTENSITY = 1.1;

// Material colors (wood tones)
/** Wood color for cabinet sides */
const SIDE_COLOR = new Color3(0.45, 0.35, 0.24); // Dark brown
/** Wood color for shelves */
const SHELF_COLOR = new Color3(0.77, 0.65, 0.48); // Medium brown
/** Wood color for back panel */
const BACK_COLOR = new Color3(0.62, 0.49, 0.34); // Medium-dark brown

// Unit conversion constants
/** Converts millimeters to Babylon.js scene units (1 unit ≈ 1 meter) */
const MM_TO_SCENE = (value: number) => value / 1000;
/** Default board thickness in millimeters (fallback if parts empty) */
const DEFAULT_THICKNESS_MM = 16;

/**
 * Renders a 3D cabinet visualization using Babylon.js.
 * Expects parts with specific names: 'Left Side', 'Right Side', 'Bottom', 'Top Rail', 'Back'
 */
export default function CabinetScene({ parts }: CabinetSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const engine = new Engine(canvas, true);
    const scene = new Scene(engine);

    // Set background color
    scene.clearColor.set(SCENE_BG_COLOR.r, SCENE_BG_COLOR.g, SCENE_BG_COLOR.b, SCENE_BG_COLOR.a);

    // Configure camera with arc rotation (orbit around target)
    const camera = new ArcRotateCamera(
      'camera',
      CAMERA_ALPHA,
      CAMERA_BETA,
      CAMERA_DISTANCE,
      CAMERA_TARGET,
      scene,
    );
    camera.attachControl(canvas, true);

    // Add hemisphere light for even illumination
    const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene);
    light.intensity = LIGHT_INTENSITY;

    // Create materials with wood colors
    const sideMaterial = new StandardMaterial('sideMaterial', scene);
    sideMaterial.diffuseColor = SIDE_COLOR;

    const shelfMaterial = new StandardMaterial('shelfMaterial', scene);
    shelfMaterial.diffuseColor = SHELF_COLOR;

    const backMaterial = new StandardMaterial('backMaterial', scene);
    backMaterial.diffuseColor = BACK_COLOR;

    // Get board thickness from first part or use default
    const thicknessMm = parts.length > 0 ? parts[0].thickness : DEFAULT_THICKNESS_MM;
    const thickness = MM_TO_SCENE(thicknessMm);

    // Find required cabinet parts by name (case-sensitive)
    const partsByName = new Map<string, CabinetPart>();
    parts.forEach((part) => {
      partsByName.set(part.name, part);
    });

    const leftSide = partsByName.get('Left Side');
    const rightSide = partsByName.get('Right Side');
    const bottom = partsByName.get('Bottom');
    const topRail = partsByName.get('Top Rail');
    const back = partsByName.get('Back');

    // Only render if all required parts are present
    if (!leftSide || !rightSide || !bottom || !topRail || !back) {
      console.warn('Cabinet scene: Missing required parts. Expected: Left Side, Right Side, Bottom, Top Rail, Back');
    } else {
      // Calculate cabinet dimensions in scene units
      const cabinetHeight = MM_TO_SCENE(leftSide.height);
      const cabinetDepth = MM_TO_SCENE(leftSide.width);
      const internalWidth = MM_TO_SCENE(bottom.width);
      const outerWidth = internalWidth + thickness * 2;
      const bottomDepth = MM_TO_SCENE(bottom.height);
      const railHeight = MM_TO_SCENE(topRail.height);
      const backHeight = MM_TO_SCENE(back.height);

      // Left side panel
      const leftMesh = MeshBuilder.CreateBox(
        'leftSide',
        {
          width: thickness,
          height: cabinetHeight,
          depth: cabinetDepth,
        },
        scene,
      );
      leftMesh.position = new Vector3(
        -outerWidth / 2 + thickness / 2,
        cabinetHeight / 2,
        0,
      );
      leftMesh.material = sideMaterial;

      // Right side panel
      const rightMesh = MeshBuilder.CreateBox(
        'rightSide',
        {
          width: thickness,
          height: cabinetHeight,
          depth: cabinetDepth,
        },
        scene,
      );
      rightMesh.position = new Vector3(
        outerWidth / 2 - thickness / 2,
        cabinetHeight / 2,
        0,
      );
      rightMesh.material = sideMaterial;

      // Bottom shelf
      const bottomMesh = MeshBuilder.CreateBox(
        'bottom',
        {
          width: internalWidth,
          height: thickness,
          depth: bottomDepth,
        },
        scene,
      );
      bottomMesh.position = new Vector3(0, thickness / 2, 0);
      bottomMesh.material = shelfMaterial;

      // Top rail
      const topRailMesh = MeshBuilder.CreateBox(
        'topRail',
        {
          width: internalWidth,
          height: railHeight,
          depth: thickness,
        },
        scene,
      );
      topRailMesh.position = new Vector3(
        0,
        cabinetHeight - railHeight / 2,
        cabinetDepth / 2 - thickness / 2,
      );
      topRailMesh.material = shelfMaterial;

      // Back panel
      const backMesh = MeshBuilder.CreateBox(
        'back',
        {
          width: internalWidth,
          height: backHeight,
          depth: thickness,
        },
        scene,
      );
      backMesh.position = new Vector3(
        0,
        thickness + backHeight / 2,
        -cabinetDepth / 2 + thickness / 2,
      );
      backMesh.material = backMaterial;
    }

    engine.runRenderLoop(() => {
      scene.render();
    });

    const handleResize = () => {
      engine.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      scene.dispose();
      engine.dispose();
    };
  }, [parts]);

  return (
    <div>
      <h2 className="scene-title">3D Cabinet View</h2>
      <div className="scene-wrapper">
        <canvas ref={canvasRef} className="scene-canvas" />
      </div>
    </div>
  );
}