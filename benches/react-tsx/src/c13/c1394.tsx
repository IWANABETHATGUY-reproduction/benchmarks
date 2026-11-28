import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4183 } from '../c41/c4183';
import { Component4184 } from '../c41/c4184';
import { Component4185 } from '../c41/c4185';

interface Item1394<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1394 { Compact, Expanded, Hidden }

export interface Component1394Props extends BaseProps {
  label?: string;
  initialMode?: Mode1394;
  children?: ReactNode;
}

function computeItems1394(seed: number, size: number): Item1394[] {
  const items: Item1394[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 199) % 997 });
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

export function Component1394({ id, depth, className, onSelect, label = 'Component 1394', initialMode = Mode1394.Compact }: Component1394Props) {
  const [mode, setMode] = useState<Mode1394>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1394(199, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1394.Compact ? Mode1394.Expanded : Mode1394.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1394.Hidden) return null;

  return (
    <section className={classNames('component-1394', className, mode === Mode1394.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1394.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4183 id={id + '-4183'} depth={depth + 1} onSelect={onSelect} />
        <Component4184 id={id + '-4184'} depth={depth + 1} onSelect={onSelect} />
        <Component4185 id={id + '-4185'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
