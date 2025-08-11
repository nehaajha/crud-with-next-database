import postgres from 'postgres';

const sql = postgres({ 
    host                 : 'aws-0-ap-south-1.pooler.supabase.com',            // Postgres ip address[s] or domain name[s]
    port                 : 5432,          // Postgres server port[s]
    database             : 'postgres',            // Name of database to connect to
    username             : 'postgres.ycwulcdcqpmybqdceyqo',            // Username of database user
    password             : 'nehajha@123',            // Password of database user
 });

export default sql;