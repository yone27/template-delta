import { Box, Text } from "@chakra-ui/react";
import { useEffect, useState, cloneElement } from "react";
import { SpinnerLoading } from "../../../components";
import "./drag-drop.css";
import CsvIcon from "../assets/CsvIcon";

interface FileUploaderProps {
    onFilesSelected: (files: File[]) => void;
    width?: string | number;
    height?: string | number;
    loading?: boolean;
    icon?: React.ReactNode;
    fileAccept?: string;
}

const FileUploader: React.FC<FileUploaderProps> = ({
    onFilesSelected,
    width,
    height,
    loading,
    icon,
    fileAccept
}) => {
    const [file, setFile] = useState<File | null>(null);
    const [isOnDraggaver, setIsOnDraggaver] = useState(false)
    const [isLoading, setIsLoading] = useState(false);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setIsLoading(true);
        }
    };

    const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        const droppedFile = event.dataTransfer.files[0];
        if (droppedFile) {
            setIsLoading(true);
            setFile(droppedFile);
        }
    };

    useEffect(() => {
        if (file) {
            setTimeout(() => {
                onFilesSelected([file]);
                setIsLoading(false);
            }, 1000);
        }
    }, [file, onFilesSelected]);

    // Clona el icono y le pasa el fill adecuado si es un ReactElement
    const iconToRender = icon
        ? (typeof icon === "object" && "type" in icon
            ? cloneElement(icon as React.ReactElement, { fill: file?.name ? '#00568e' : '#CBD5E0' })
            : icon)
        : <CsvIcon fill={file?.name ? '#00568e' : '#CBD5E0'} />;

    return (
        <section className="drag-drop" style={{ width: width, height: height }}>
            <div
                className={`${loading ? "no-clicker" : ""} document-uploader ${isOnDraggaver ? "upload-box focus-document" : "upload-box"}`}
                onDrop={handleDrop}
                onDragOver={(event) => {
                    event.preventDefault()
                    if (!loading) {
                        setIsOnDraggaver(true)
                    }
                }}
                onDragLeave={() => {
                    if (!loading) {
                        setIsOnDraggaver(false)
                    }
                }
                }
                onMouseLeave={() => {
                    if (!loading) {
                        setIsOnDraggaver(false)
                    }
                }}
            >
                <Box display={'flex'} flexDirection={'column'} alignItems={'center'}>
                    <div className="icon-wrapper">
                        {isLoading ? (
                            <SpinnerLoading />
                        ) : (
                            iconToRender
                        )}
                    </div>
                    <Text color={"#7A7A7A"} mt={'20px'} fontSize={'20px'}>
                        {file?.name ? file?.name : 'Arrastra y suelta el archivo aquí'}
                    </Text>
                </Box>
                <label
                    htmlFor="browse" className={`inner-btc-browse ${loading ? "no-clicker" : ""}`}>
                </label>
            </div>
            <Box mt={'30px'} mb={'30px'} textAlign={'center'}>
                <input
                    type="file"
                    hidden
                    id="browse"
                    onChange={handleFileChange}
                    accept={fileAccept || ".csv"}
                />
                <label htmlFor="browse" className={`browse-btn ${loading ? "no-clicker" : ""}`} >
                    O subir desde tu dispositivo
                </label>
            </Box>
        </section>
    );
};

export default FileUploader;