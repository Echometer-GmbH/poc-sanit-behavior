import './style.css'
import {Editor, getSchema} from "@tiptap/core";
import {Doc} from "yjs";
import Collaboration from "@tiptap/extension-collaboration";
import Text from "@tiptap/extension-text";
import Document from "@tiptap/extension-document";
import Heading from "@tiptap/extension-heading";
import Paragraph from "@tiptap/extension-paragraph";
import {IndexeddbPersistence} from "y-indexeddb";
import {
    yXmlFragmentToProsemirror,
    yXmlFragmentToProsemirrorJSON,
    yXmlFragmentToProseMirrorRootNode
} from "y-prosemirror";


console.log(`test`)
const editor1 = document.querySelector<HTMLDivElement>('#editor1')

const doc = new Doc()
const fragment = doc.getXmlFragment('fragment')

new IndexeddbPersistence('testing', doc)


new Editor({
    element: editor1,
    enableContentCheck: true,
    emitContentError: true,
    onContentError({error, editor, disableCollaboration}) {
        editor.setEditable(false, false)
        disableCollaboration()
        console.log(error)
    },
    extensions: [
        Text,
        Document,
        Paragraph,
        Heading,
        Collaboration.configure({fragment})
    ]
})

setTimeout(() => {
    const schema = getSchema([
            Text,
            Document,
            Paragraph,
            // if we omit Heading from the schema,
            // Heading,
        ]
    )

    // START HERE
    // faulty or at least unexpected behavior: this will actively remove the heading from the yxmlFragment

    // uncomment the following 5 lines to reproduce the issue AFTER you added a headline to the
    // editor content (use # followed by a space)

    // const json = yXmlFragmentToProseMirrorRootNode(
    //     fragment,
    //     schema,
    // )
    // console.log(json)


    // POSSIBLE WORKAROUNDS

    // OPTION 1: Workaround by cloning the fragments content
    // const doc = new Doc()
    // const newFragment = doc.getXmlFragment('fragment')
    // doc.getXmlFragment('fragment').insert(0, fragment.toArray().map(item => item instanceof AbstractType ? item.clone() : item) as any);
    //
    // const json = yXmlFragmentToProseMirrorRootNode(
    //     newFragment,
    //     schema,
    // )
    // console.log(json)


    // OPTION 2: throwing an error, without modifying the fragment.
    // const json = yXmlFragmentToProsemirror(schema, fragment)
    // console.log(json)

    // OPTION 3: Doesn't know about the schema - no error, but also no schema validation (as expected)
    // const json = yXmlFragmentToProsemirrorJSON(fragment)
    // console.log(json)

}, 1000)
