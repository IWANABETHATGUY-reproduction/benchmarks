import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component502 } from '../c5/c502';
import { Component503 } from '../c5/c503';
import { Component504 } from '../c5/c504';

interface Item167<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode167 { Compact, Expanded, Hidden }

export interface Component167Props extends BaseProps {
  label?: string;
  initialMode?: Mode167;
  children?: ReactNode;
}

function computeItems167(seed: number, size: number): Item167[] {
  const items: Item167[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 871) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component167({ id, depth, className, onSelect, label = 'Component 167', initialMode = Mode167.Compact }: Component167Props) {
  const [mode, setMode] = useState<Mode167>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems167(871, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode167.Compact ? Mode167.Expanded : Mode167.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode167.Hidden) return null;

  return (
    <section className={classNames('component-167', className, mode === Mode167.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode167.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component502 id={id + '-502'} depth={depth + 1} onSelect={onSelect} />
        <Component503 id={id + '-503'} depth={depth + 1} onSelect={onSelect} />
        <Component504 id={id + '-504'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
