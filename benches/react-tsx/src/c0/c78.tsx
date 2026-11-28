import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component235 } from '../c2/c235';
import { Component236 } from '../c2/c236';
import { Component237 } from '../c2/c237';

interface Item78<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode78 { Compact, Expanded, Hidden }

export interface Component78Props extends BaseProps {
  label?: string;
  initialMode?: Mode78;
  children?: ReactNode;
}

function computeItems78(seed: number, size: number): Item78[] {
  const items: Item78[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 401) % 997 });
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

export function Component78({ id, depth, className, onSelect, label = 'Component 78', initialMode = Mode78.Compact }: Component78Props) {
  const [mode, setMode] = useState<Mode78>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems78(401, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode78.Compact ? Mode78.Expanded : Mode78.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode78.Hidden) return null;

  return (
    <section className={classNames('component-78', className, mode === Mode78.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode78.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component235 id={id + '-235'} depth={depth + 1} onSelect={onSelect} />
        <Component236 id={id + '-236'} depth={depth + 1} onSelect={onSelect} />
        <Component237 id={id + '-237'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
