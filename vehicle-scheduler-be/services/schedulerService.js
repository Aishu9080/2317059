const axios=require("axios");
const TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzE3MDU5QG5lYy5lZHUuaW4iLCJleHAiOjE3ODI5NzQ3MzcsImlhdCI6MTc4Mjk3MzgzNywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjY0OTJkYjNiLWNiZTQtNDQ0Yy1hODAxLWFmMWU5MGQ1Y2NkNSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFpc2h3YXJ5YSBrIiwic3ViIjoiMzk5Yzc1Y2YtMTdiOS00MGQ2LTk3YTgtYjVjMTJlNDcxZmFjIn0sImVtYWlsIjoiMjMxNzA1OUBuZWMuZWR1LmluIiwibmFtZSI6ImFpc2h3YXJ5YSBrIiwicm9sbE5vIjoiMjMxNzA1OSIsImFjY2Vzc0NvZGUiOiJFUnpVeXgiLCJjbGllbnRJRCI6IjM5OWM3NWNmLTE3YjktNDBkNi05N2E4LWI1YzEyZTQ3MWZhYyIsImNsaWVudFNlY3JldCI6IkdIeWhnYXJiYXVXZ2V4S2QifQ.MjK4dKsmVR2u2DALwByi9c_oFEkHx-fVahai_jC4HAg";

async function getDepots(){
    try{
        const response=await axios.get("http://4.224.186.213/evaluation-service/depots",{
            headers:{
                Authorization:`Bearer ${TOKEN}`
            }
        });
        return response.data.deposts;
    }
    catch(error){
        console.log(error.message);
        }
    }
    async function getVehicles(){
        try{
            const response=await axios.get("http://4.224.186.213/evaluation-service/vehicles",{
                headers:{
                    Authorization:`Bearer ${TOKEN}` 
                }
            });
            return response.data.vehicles;
        }
        catch(error){
            console.log(error.message);
        }
    }
    async function scheduleTask(){
        const depots=await getDepots();
        const vehicles=await getVehicles();
        const result=[];
        for(const depot of depots){
            const maxImpact=knapsack(vehicles,depot.MechanicHours);
            result.push({DepotId:depot.ID,MechanicHours:depot.MechanicHours,MaxImpact:maxImpact});
        }
        return result;
    }
    module.exports={scheduleTask};


function knapsack(vehicles,maxHours){
    const dp=Array(maxHours+1).fill(0);
    for(let h=maxHours;h>=vehicle.Duration;h--){
        dp[h]=Math.max(dp[h],dp[h-vehicle.Duration]+vehicle.Impact);
    }
}
return dp[maxHours];