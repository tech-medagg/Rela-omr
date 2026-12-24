import 'dotenv/config';
import pg from 'pg';
import {readFile} from 'node:fs/promises';
import {departments,doctors,packages} from './data.js';
if(!process.env.DATABASE_URL)throw Error('Set DATABASE_URL in .env first');
const pool=new pg.Pool({connectionString:process.env.DATABASE_URL});
const c=await pool.connect();
try{await c.query('BEGIN');await c.query(await readFile(new URL('./db/schema.sql',import.meta.url),'utf8'));
for(const d of departments)await c.query('INSERT INTO departments(id,slug,name,category,short_desc,image_url,is_featured) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(slug) DO NOTHING',[d.id,d.slug,d.name,d.category,d.short_desc,d.image,d.is_featured]);
for(const d of doctors)await c.query('INSERT INTO doctors(id,slug,role_title,department_id,availability_label,sunday_clinic,focus_areas) VALUES($1,$2,$3,$4,$5,$6,$7) ON CONFLICT(slug) DO NOTHING',[d.id,d.slug,d.role_title,d.department_id,d.availability_label,d.sunday_clinic,d.focus_areas]);
for(const p of packages)await c.query('INSERT INTO health_packages(slug,name,tier,summary) VALUES($1,$2,$3,$4) ON CONFLICT(slug) DO NOTHING',[p.slug,p.name,p.tier,p.summary]);
await c.query("SELECT setval(pg_get_serial_sequence('departments','id'),(SELECT max(id) FROM departments))");await c.query("SELECT setval(pg_get_serial_sequence('doctors','id'),(SELECT max(id) FROM doctors))");await c.query('COMMIT');console.log('Database ready');
}catch(e){await c.query('ROLLBACK');throw e}finally{c.release();await pool.end()}
