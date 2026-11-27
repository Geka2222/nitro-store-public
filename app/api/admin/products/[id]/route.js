import{NextResponse}from'next/server';import{getSql}from'@/lib/db';import{requireAdmin}from'@/lib/admin';const runtime='nodejs';async function PATCH(_0x5a5288,{params:_0x20d792}){const _0x24b546=requireAdmin('products');if(_0x24b546)return _0x24b546;try{const _0x19e3e7=await _0x5a5288['json'](),_0x4f40b8=Number(_0x20d792['id']);return await getSql()`
      UPDATE products SET
        name = ${_0x19e3e7['name']},
        sub = ${_0x19e3e7['sub']||null},
        category = ${_0x19e3e7['category']},
        price = ${Number(_0x19e3e7['price'])},
        old_price = ${_0x19e3e7['old_price']?Number(_0x19e3e7['old_price']):null},
        description = ${_0x19e3e7['description']||null},
        emoji = ${_0x19e3e7['emoji']||'\u{1F3AE}'},
        image = ${_0x19e3e7['image']||null},
        badge = ${_0x19e3e7['badge']||null},
        stock = ${Number(_0x19e3e7['stock'])||0x0},
        featured = ${!!_0x19e3e7['featured']},
        active = ${_0x19e3e7['active']!==![]}
      WHERE id = ${_0x4f40b8}`,NextResponse['json']({'ok':!![]});}catch{return NextResponse['json']({'error':'\u062A\u0639\u0630\u0631\x20\u0627\u0644\u062A\u062D\u062F\u064A\u062B'},{'status':0x1f4});}}async function DELETE(_0x59b767,{params:_0x2818fa}){const _0x163a4c=requireAdmin('products');if(_0x163a4c)return _0x163a4c;return await getSql()`UPDATE products SET active = false WHERE id = ${Number(_0x2818fa['id'])}`,NextResponse['json']({'ok':!![]});}export{DELETE,PATCH,runtime};