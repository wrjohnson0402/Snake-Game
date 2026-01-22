---
name: Snake Game Blazor App
overview: ""
todos: []
---

# Snake Game - Blazor WebAssembly Application

## Overview
A simple snake game built with Blazor WebAssembly where the game logic runs entirely in the browser. The snake is white with visible segments, food items are animated spinning floppy disks, and the game includes wall collision, score tracking, and high score persistence.

## Architecture

```
BlazorWebAssemblyApp/
├── Program.cs                 # App entry point
├── App.razor                  # Root component
├── Properties/
│   └── launchSettings.json   # Launch configuration for self-hosting
├── Components/
│   ├── SnakeGame.razor       # Main game component
│   └── SnakeGame.razor.cs    # Game logic (C# code-behind)
├── Models/
│   ├── Position.cs           # 2D position struct
│   ├── Direction.cs          # Movement direction enum
│   └── GameState.cs          # Game state enum
└── wwwroot/
    ├── index.html            # HTML entry point
    └── css/                  # Styles
```

## Self-Hosting Configuration

To enable the project to run with `dotnet run`, add launch settings configuration:
- Create `Properties/launchSettings.json` with HTTP and HTTPS profiles
- Configure development server ports (HTTP: 5000, HTTPS: 5001)
- Enable Blazor WebAssembly debugging support

## Implementation Details

### Core Game Components

**SnakeGame.razor.cs** - Main game logic:
- Snake represented as `List<Position>` with head at index 0
- Food position stored as `P