import java.util.*;
class Solution {
    public boolean validPath(int n, int[][] edges, int source, int destination) {
        //create an Adjancey List
        List<List<Integer>>adj = new ArrayList<>();
        for(int i = 0 ; i< n ; i++){
            adj.add(new ArrayList<>());
        }
        //Add edges
        for(int [] edge: edges){
            int u = edge[0];
            int v = edge[1];
            adj.get(u).add(v);
            adj.get(v).add(u);
        }
        //Visited Array
        boolean [] visited = new boolean[n];
        // Return dfs 
        return dfs(source,destination,adj,visited);
    }
    public boolean dfs(int node, int destination, List<List<Integer>>adj,boolean[] visited){
        //Base Condition 
        if(node == destination){
            return true;
        }
        visited[node] = true;
    
    
        //neighour
        for(int neighour: adj.get(node)){
            // neighour is not visited
            if (!visited[neighour]){
                if(dfs(neighour,destination,adj,visited)){
                    return true;
                }

            }
        }
        return false;


    }

}
