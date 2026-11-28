import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1303 } from '../c13/c1303';
import { Component1304 } from '../c13/c1304';
import { Component1305 } from '../c13/c1305';

interface Item434<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode434 { Compact, Expanded, Hidden }

export interface Component434Props extends BaseProps {
  label?: string;
  initialMode?: Mode434;
  children?: ReactNode;
}

function computeItems434(seed: number, size: number): Item434[] {
  const items: Item434[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 85) % 997 });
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

export function Component434({ id, depth, className, onSelect, label = 'Component 434', initialMode = Mode434.Compact }: Component434Props) {
  const [mode, setMode] = useState<Mode434>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems434(85, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode434.Compact ? Mode434.Expanded : Mode434.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode434.Hidden) return null;

  return (
    <section className={classNames('component-434', className, mode === Mode434.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode434.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1303 id={id + '-1303'} depth={depth + 1} onSelect={onSelect} />
        <Component1304 id={id + '-1304'} depth={depth + 1} onSelect={onSelect} />
        <Component1305 id={id + '-1305'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
