import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4057 } from '../c40/c4057';
import { Component4058 } from '../c40/c4058';
import { Component4059 } from '../c40/c4059';

interface Item1352<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1352 { Compact, Expanded, Hidden }

export interface Component1352Props extends BaseProps {
  label?: string;
  initialMode?: Mode1352;
  children?: ReactNode;
}

function computeItems1352(seed: number, size: number): Item1352[] {
  const items: Item1352[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 294) % 997 });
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

export function Component1352({ id, depth, className, onSelect, label = 'Component 1352', initialMode = Mode1352.Compact }: Component1352Props) {
  const [mode, setMode] = useState<Mode1352>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1352(294, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1352.Compact ? Mode1352.Expanded : Mode1352.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1352.Hidden) return null;

  return (
    <section className={classNames('component-1352', className, mode === Mode1352.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1352.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4057 id={id + '-4057'} depth={depth + 1} onSelect={onSelect} />
        <Component4058 id={id + '-4058'} depth={depth + 1} onSelect={onSelect} />
        <Component4059 id={id + '-4059'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
