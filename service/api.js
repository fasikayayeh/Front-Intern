// BASE_URL='http://localhost:8000/api/v1/'

// export const createApplication = async (applicationData) => {
//     try {  
//         const response = await fetch(`${BASE_URL}applications`, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//             },

//             body: JSON.stringify(applicationData),
//         });
//         if (!response.ok) {
//             throw new Error('Failed to create application');
//         }
//         return await response.json();
//     } catch (error) {
//         console.error('Error creating application:', error);
//         throw error;
//     }
// };

// export const getApplications = async () => {
//     try {
//         const response = await fetch(`${BASE_URL}applications`);
//         if (!response.ok) {
//             throw new Error('Failed to fetch applications');
//         }
//         return await response.json();
//     } catch (error) {
//         console.error('Error fetching applications:', error);
//         throw error;
//     }
// };

// export const deleteApplication = async (id) => {
//     try {
//         const response = await fetch(`${BASE_URL}applications/${id}`, {
//             method: 'DELETE',
//         });
//         if (!response.ok) {
//             throw new Error('Failed to delete application');
//         }
//         return await response.json();
//     }
//     catch (error) {
//         console.error('Error deleting application:', error);
//         throw error;
//     }
// };
