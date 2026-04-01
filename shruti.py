import sys
def min_triangulation(values):
    n = len(values)
    dp = [[0 for _ in range(n)] for _ in range(n)]
    for gap in range(2, n):
        for i in range(n - gap):
            j = i + gap
            dp[i][j] = sys.maxsize
            
            for k in range(i + 1, j):
                cost = (dp[i][k] +
                        dp[k][j] +
                        values[i] * values[j] * values[k])
                
                if cost < dp[i][j]:
                    dp[i][j] = cost
                    
    return dp[0][n - 1]
values = [1, 3, 1, 4, 1, 5]
print("Minimum Triangulation Cost:", min_triangulation(values))