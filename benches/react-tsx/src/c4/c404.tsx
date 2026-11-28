import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1213 } from '../c12/c1213';
import { Component1214 } from '../c12/c1214';
import { Component1215 } from '../c12/c1215';

interface Item404<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode404 { Compact, Expanded, Hidden }

export interface Component404Props extends BaseProps {
  label?: string;
  initialMode?: Mode404;
  children?: ReactNode;
}

function computeItems404(seed: number, size: number): Item404[] {
  const items: Item404[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 312) % 997 });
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

export function Component404({ id, depth, className, onSelect, label = 'Component 404', initialMode = Mode404.Compact }: Component404Props) {
  const [mode, setMode] = useState<Mode404>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems404(312, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode404.Compact ? Mode404.Expanded : Mode404.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode404.Hidden) return null;

  return (
    <section className={classNames('component-404', className, mode === Mode404.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode404.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1213 id={id + '-1213'} depth={depth + 1} onSelect={onSelect} />
        <Component1214 id={id + '-1214'} depth={depth + 1} onSelect={onSelect} />
        <Component1215 id={id + '-1215'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
