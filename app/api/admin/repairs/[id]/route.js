import{NextResponse}from'next/server';import{getSql}from'@/lib/db';import{requireAdmin}from'@/lib/admin';import{REPAIR_STATUSES}from'@/lib/settings';const runtime='nodejs';async function PATCH(_0x386b29,{params:_0x3b922c}){const _0x4e9df3=requireAdmin('repairs');if(_0x4e9df3)return _0x4e9df3;try{const _0x4575fc=await _0x386b29['json']();if(_0x4575fc['status']&&!REPAIR_STATUSES['includes'](_0x4575fc['status']))return NextResponse['json']({'error':'\u062D\u0627\u0644\u0629\x20\u063A\u064A\u0631\x20\u0635\u062D\u064A\u062D\u0629'},{'status':0x190});return await getSql()`
      UPDATE repairs SET
        status = COALESCE(${_0x4575fc['status']??null}, status),
        cost = COALESCE(${_0x4575fc['cost']!=null&&_0x4575fc['cost']!==''?Number(_0x4575fc['cost']):null}, cost),
        tech_notes = COALESCE(${_0x4575fc['tech_notes']??null}, tech_notes),
        updated_at = now()
      WHERE id = ${Number(_0x3b922c['id'])}`,NextResponse['json']({'ok':!![]});}catch{return NextResponse['json']({'error':'\u062A\u0639\u0630\u0631\x20\u0627\u0644\u062A\u062D\u062F\u064A\u062B'},{'status':0x1f4});}}export{PATCH,runtime};