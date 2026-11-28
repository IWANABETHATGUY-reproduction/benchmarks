import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1402 } from '../c14/c1402';
import { Component1403 } from '../c14/c1403';
import { Component1404 } from '../c14/c1404';

interface Item467<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode467 { Compact, Expanded, Hidden }

export interface Component467Props extends BaseProps {
  label?: string;
  initialMode?: Mode467;
  children?: ReactNode;
}

function computeItems467(seed: number, size: number): Item467[] {
  const items: Item467[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 530) % 997 });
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

export function Component467({ id, depth, className, onSelect, label = 'Component 467', initialMode = Mode467.Compact }: Component467Props) {
  const [mode, setMode] = useState<Mode467>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems467(530, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode467.Compact ? Mode467.Expanded : Mode467.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode467.Hidden) return null;

  return (
    <section className={classNames('component-467', className, mode === Mode467.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode467.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1402 id={id + '-1402'} depth={depth + 1} onSelect={onSelect} />
        <Component1403 id={id + '-1403'} depth={depth + 1} onSelect={onSelect} />
        <Component1404 id={id + '-1404'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
