create table products(id bigint generated always as identity primary key,name text not null,price numeric not null check(price>0),
 stock int not null check(stock>0),live boolean not null default false);
create table claims(code text primary key,product_id bigint not null references products,phone text not null,
 redeemed_at timestamptz,answers jsonb,unique(product_id,phone));
alter table products enable row level security;
alter table claims enable row level security;
create function claim_sample(p bigint,ph text,c text) returns text language plpgsql set search_path=public as $$
declare s int;
begin
 select stock into s from products where id=p and live for update;
 if s is null then return 'Product not available.'; end if;
 if exists(select 1 from claims where product_id=p and phone=ph) then return 'This number has already claimed this product.'; end if;
 if (select count(*) from claims where product_id=p)>=s then return 'All samples have been claimed.'; end if;
 insert into claims(code,product_id,phone) values(c,p,ph);
 return 'ok';
end $$;
revoke execute on function claim_sample from public,anon,authenticated;
