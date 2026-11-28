import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1819 } from '../c18/c1819';
import { Component1820 } from '../c18/c1820';
import { Component1821 } from '../c18/c1821';

interface Item606<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode606 { Compact, Expanded, Hidden }

export interface Component606Props extends BaseProps {
  label?: string;
  initialMode?: Mode606;
  children?: ReactNode;
}

function computeItems606(seed: number, size: number): Item606[] {
  const items: Item606[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 340) % 997 });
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

export function Component606({ id, depth, className, onSelect, label = 'Component 606', initialMode = Mode606.Compact }: Component606Props) {
  const [mode, setMode] = useState<Mode606>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems606(340, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode606.Compact ? Mode606.Expanded : Mode606.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode606.Hidden) return null;

  return (
    <section className={classNames('component-606', className, mode === Mode606.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode606.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1819 id={id + '-1819'} depth={depth + 1} onSelect={onSelect} />
        <Component1820 id={id + '-1820'} depth={depth + 1} onSelect={onSelect} />
        <Component1821 id={id + '-1821'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
