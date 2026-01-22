# Snake Game - Blazor WebAssembly

A simple snake game built with Blazor WebAssembly featuring a white snake with visible segments, spinning floppy disk food items, wall collision detection, and score tracking.

## Features

- White snake with easily visible segments
- Animated spinning floppy disk food items
- Wall collision (no wrapping around)
- Score and high score tracking
- High scores saved in browser localStorage
- Keyboard controls (Arrow keys or WASD)

## Requirements

- .NET 8 SDK or later
- A modern web browser

## Running the Application

1. Restore dependencies:
   ```
   dotnet restore
   ```

2. Run the application:
   ```
   dotnet run
   ```

3. Open your browser and navigate to the URL shown in the console (typically `https://localhost:5001` or `http://localhost:5000`)

## How to Play

- Use **Arrow keys** or **WASD** to control the snake
- Eat the spinning floppy disks to grow and increase your score
- Avoid hitting the walls or your own tail
- Try to beat your high score!

## Project Structure

- `Components/SnakeGame.razor` - Main game component
- `Models/` - Game data models (Position, Direction, GameState)
- `wwwroot/` - Static web assets (HTML, CSS, JavaScript)
- `Program.cs` - Application entry point
