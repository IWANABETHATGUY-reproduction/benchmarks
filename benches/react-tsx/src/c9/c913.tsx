import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2740 } from '../c27/c2740';
import { Component2741 } from '../c27/c2741';
import { Component2742 } from '../c27/c2742';

interface Item913<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode913 { Compact, Expanded, Hidden }

export interface Component913Props extends BaseProps {
  label?: string;
  initialMode?: Mode913;
  children?: ReactNode;
}

function computeItems913(seed: number, size: number): Item913[] {
  const items: Item913[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 156) % 997 });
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

export function Component913({ id, depth, className, onSelect, label = 'Component 913', initialMode = Mode913.Compact }: Component913Props) {
  const [mode, setMode] = useState<Mode913>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems913(156, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode913.Compact ? Mode913.Expanded : Mode913.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode913.Hidden) return null;

  return (
    <section className={classNames('component-913', className, mode === Mode913.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode913.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2740 id={id + '-2740'} depth={depth + 1} onSelect={onSelect} />
        <Component2741 id={id + '-2741'} depth={depth + 1} onSelect={onSelect} />
        <Component2742 id={id + '-2742'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
