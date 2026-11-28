import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component766 } from '../c7/c766';
import { Component767 } from '../c7/c767';
import { Component768 } from '../c7/c768';

interface Item255<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode255 { Compact, Expanded, Hidden }

export interface Component255Props extends BaseProps {
  label?: string;
  initialMode?: Mode255;
  children?: ReactNode;
}

function computeItems255(seed: number, size: number): Item255[] {
  const items: Item255[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 183) % 997 });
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

export function Component255({ id, depth, className, onSelect, label = 'Component 255', initialMode = Mode255.Compact }: Component255Props) {
  const [mode, setMode] = useState<Mode255>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems255(183, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode255.Compact ? Mode255.Expanded : Mode255.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode255.Hidden) return null;

  return (
    <section className={classNames('component-255', className, mode === Mode255.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode255.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component766 id={id + '-766'} depth={depth + 1} onSelect={onSelect} />
        <Component767 id={id + '-767'} depth={depth + 1} onSelect={onSelect} />
        <Component768 id={id + '-768'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
