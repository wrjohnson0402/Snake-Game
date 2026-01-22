using System.Text.Json.Serialization;

namespace BlazorWebAssemblyApp.Models;

public struct Position
{
    [JsonPropertyName("x")]
    public int X { get; set; }
    
    [JsonPropertyName("y")]
    public int Y { get; set; }

    public Position(int x, int y)
    {
        X = x;
        Y = y;
    }

    public static bool operator ==(Position left, Position right)
    {
        return left.X == right.X && left.Y == right.Y;
    }

    public static bool operator !=(Position left, Position right)
    {
        return !(left == right);
    }

    public override bool Equals(object? obj)
    {
        return obj is Position position && this == position;
    }

    public override int GetHashCode()
    {
        return HashCode.Combine(X, Y);
    }
}
