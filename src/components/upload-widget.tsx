import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import type { UploadWidgetProps, UploadWidgetValue } from '@/types'

const UploadWidget = ({ value = null, onChange, disabled = false }: UploadWidgetProps) => {
  const widgetRef = useRef<CloudinaryWidget | null>(null)
  const onChangeRef = useRef(onChange)
  const deleteTokenRef = useRef<string | null>(null)
  const [preview, setPreview] = useState<UploadWidgetValue | null>(value)
  const [isRemoving, setIsRemoving] = useState(false)
  const [message, setMessage] = useState('')

  onChangeRef.current = onChange

  useEffect(() => {
    setPreview(value)
    if (!value) {
      deleteTokenRef.current = null
    }
  }, [value?.url, value?.publicId])

  useEffect(() => {
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

    if (!cloudName || !uploadPreset) {
      setMessage('Cloudinary is not configured. Set the Cloudinary cloud name and upload preset.')
      return
    }

    if (!window.cloudinary) {
      setMessage('The Cloudinary upload widget could not be loaded. Please refresh and try again.')
      return
    }

    widgetRef.current = window.cloudinary.createUploadWidget(
      {
        cloudName,
        uploadPreset,
        resourceType: 'image',
        multiple: false,
        maxFiles: 1,
        clientAllowedFormats: ['png', 'jpg', 'jpeg', 'webp'],
      },
      (error, result) => {
        if (error) {
          setMessage('The image could not be uploaded. Please try again.')
          return
        }

        if (result?.event !== 'success') return

        const { secure_url: url, public_id: publicId, delete_token: deleteToken } = result.info
        if (!url || !publicId) {
          setMessage('Cloudinary returned incomplete image details. Please upload the image again.')
          return
        }

        const uploadedValue = { url, publicId }
        deleteTokenRef.current = deleteToken ?? null
        setPreview(uploadedValue)
        setMessage('')
        onChangeRef.current?.(uploadedValue)
      },
    )

    return () => {
      const widget = widgetRef.current
      widgetRef.current = null
      if (widget) {
        void widget.destroy().catch((error: unknown) => {
          console.error('Unable to destroy the Cloudinary upload widget', error)
        })
      }
    }
  }, [])

  const openWidget = () => {
    if (disabled) return
    if (!widgetRef.current) {
      setMessage('The Cloudinary upload widget is unavailable. Please refresh and try again.')
      return
    }

    setMessage('')
    widgetRef.current.open()
  }

  const removeImage = async () => {
    if (!preview) return
    setIsRemoving(true)
    setMessage('')

    try {
      const deleteToken = deleteTokenRef.current
      if (deleteToken) {
        const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
        const body = new FormData()
        body.append('token', deleteToken)

        const response = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/delete_by_token`,
          { method: 'POST', body },
        )

        if (!response.ok) {
          throw new Error(`Cloudinary deletion failed with status ${response.status}`)
        }
      } else {
        setMessage('The image was removed from this form, but Cloudinary could not delete it without an upload delete token.')
      }

      deleteTokenRef.current = null
      setPreview(null)
      onChangeRef.current?.(null)
    } catch (error) {
      console.error('Unable to remove the image from Cloudinary', error)
      setMessage('The image could not be deleted from Cloudinary. It is still attached to the form.')
    } finally {
      setIsRemoving(false)
    }
  }

  return (
    <div className='space-y-3'>
      {preview && (
        <div className='flex items-center gap-3'>
          <img
            src={preview.url}
            alt='Class banner preview'
            className='h-20 w-32 rounded-md border object-cover'
          />
          <div className='flex flex-wrap gap-2'>
            <Button type='button' variant='outline' onClick={openWidget} disabled={disabled}>
              Replace image
            </Button>
            <Button
              type='button'
              variant='destructive'
              onClick={removeImage}
              disabled={disabled || isRemoving}
            >
              {isRemoving ? 'Removing…' : 'Remove image'}
            </Button>
          </div>
        </div>
      )}
      {!preview && (
        <Button type='button' variant='outline' onClick={openWidget} disabled={disabled}>
          Upload image
        </Button>
      )}
      {message && (
        <p role='status' className='text-sm text-destructive'>
          {message}
        </p>
      )}
    </div>
  )
}

export default UploadWidget
