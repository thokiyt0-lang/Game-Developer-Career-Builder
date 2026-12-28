import Home from './home'
const courses=[
['Unity Essentials','Unity Learn','Get comfortable with scenes, objects, physics and scripts in Unity.','learn.unity.com/pathway/unity-essentials','AmGSEH7QcDg','Build a cooking game in Unity','Code Monkey','Follow a complete project from player movement to working kitchen stations.'],
['Unreal Engine 5','Epic Games','Navigate the editor, place objects and light your first 3D level.','dev.epicgames.com/documentation/en-us/unreal-engine/first-hour-in-unreal-engine','k-zMkzmduqI','Your first Unreal Engine 5 scene','Unreal Sensei','Learn how materials, lighting and landscapes work together in a real scene.'],
['2D Games with Godot','Godot Docs','Use nodes, signals and scripts to make a game about dodging enemies.','docs.godotengine.org/en/stable/getting_started/first_2d_game/index.html','LOhfqjmasi0','Make a 2D platformer in Godot','Brackeys','Add movement, platforms, coins and hazards in one playable project.'],
['C# Programming','Microsoft Learn','Practice the variables, methods and logic used in Unity scripts.','learn.microsoft.com/en-us/training/paths/build-dotnet-applications-csharp/','GhQdlIFylQ8','C# for complete beginners','freeCodeCamp.org','Practice loops, conditions and classes before writing your own game logic.'],
['3D Modeling in Blender','Blender Foundation','Learn to shape meshes, apply materials and render a 3D prop.','www.blender.org/support/tutorials/','4haAdmHqGOw','Model a donut in Blender 4','Blender Guru','See a simple mesh become a finished object with icing, textures and lighting.'],
['Pixel Art Basics','Lospec','Practice pixel placement, clean outlines and small colour palettes.','lospec.com/pixel-art-tutorials/introduction-to-pixel-art-by-richard-janes','WUlgvNe4BLU','Getting started with pixel art','Brandon James Greer','See how repeated sketches and a limited palette improve a sprite.']]
const jobs:[string,string,number][]=[
['Gameplay Programmer','Write the code that controls movement, combat and player abilities.',0],
['Level Designer','Plan routes, encounters and puzzles that guide players through a level.',1],
['Game Designer','Define rules, rewards and challenges, then test how they feel to play.',2],
['AI Programmer','Create enemy behaviours and help characters find paths around obstacles.',3],
['3D Artist','Model props, buildings and characters for game environments.',4],
['Pixel Artist','Draw sprites, tiles and icons for 2D worlds.',5],
['Technical Artist','Build shaders and tools that keep artwork running smoothly in the engine.',0],
['Environment Artist','Combine scenery, textures and lighting to give a world its atmosphere.',1],
['UI Developer','Build menus, health bars and inventory screens that respond to players.',2],
['Tools Programmer','Create editors and scripts that speed up work for designers and artists.',3],
['3D Animator','Pose characters and animate actions such as walking, climbing and jumping.',4],
['QA Game Tester','Reproduce bugs, record the steps and check that fixes work in new builds.',0]]
export default function Page(){return <Home courses={courses} jobs={jobs}/>}
