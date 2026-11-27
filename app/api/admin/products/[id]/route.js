import{NextResponse}from'next/server';import{getSql}from'@/lib/db';import{requireAdmin}from'@/lib/admin';const runtime='nodejs';async function PATCH(_0xffb0a8,{params:_0x2ffc8}){const _0x2c9858=requireAdmin('products');if(_0x2c9858)return _0x2c9858;try{const _0x5aaa70=await _0xffb0a8['json'](),_0x5b6df5=Number(_0x2ffc8['id']);return await getSql()`
      UPDATE products SET
        name = ${_0x5aaa70['name']},
        sub = ${_0x5aaa70['sub']||null},
        category = ${_0x5aaa70['category']},
        price = ${Number(_0x5aaa70['price'])},
        old_price = ${_0x5aaa70['old_price']?Number(_0x5aaa70['old_price']):null},
        description = ${_0x5aaa70['description']||null},
        emoji = ${_0x5aaa70['emoji']||'\u{1F3AE}'},
        image = ${_0x5aaa70['image']||null},
        badge = ${_0x5aaa70['badge']||null},
        stock = ${Number(_0x5aaa70['stock'])||0x0},
        featured = ${!!_0x5aaa70['featured']},
        active = ${_0x5aaa70['active']!==![]}
      WHERE id = ${_0x5b6df5}`,NextResponse['json']({'ok':!![]});}catch{return NextResponse['json']({'error':'\u062A\u0639\u0630\u0631\x20\u0627\u0644\u062A\u062D\u062F\u064A\u062B'},{'status':0x1f4});}}async function DELETE(_0x14574d,{params:_0x2bf098}){const _0x5c01f9=requireAdmin('products');if(_0x5c01f9)return _0x5c01f9;return await getSql()`UPDATE products SET active = false WHERE id = ${Number(_0x2bf098['id'])}`,NextResponse['json']({'ok':!![]});}export{DELETE,PATCH,runtime};