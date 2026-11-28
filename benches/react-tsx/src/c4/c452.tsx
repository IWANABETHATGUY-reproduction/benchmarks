import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1357 } from '../c13/c1357';
import { Component1358 } from '../c13/c1358';
import { Component1359 } from '../c13/c1359';

interface Item452<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode452 { Compact, Expanded, Hidden }

export interface Component452Props extends BaseProps {
  label?: string;
  initialMode?: Mode452;
  children?: ReactNode;
}

function computeItems452(seed: number, size: number): Item452[] {
  const items: Item452[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 692) % 997 });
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

export function Component452({ id, depth, className, onSelect, label = 'Component 452', initialMode = Mode452.Compact }: Component452Props) {
  const [mode, setMode] = useState<Mode452>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems452(692, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode452.Compact ? Mode452.Expanded : Mode452.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode452.Hidden) return null;

  return (
    <section className={classNames('component-452', className, mode === Mode452.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode452.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1357 id={id + '-1357'} depth={depth + 1} onSelect={onSelect} />
        <Component1358 id={id + '-1358'} depth={depth + 1} onSelect={onSelect} />
        <Component1359 id={id + '-1359'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
