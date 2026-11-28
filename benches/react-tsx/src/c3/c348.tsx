import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1045 } from '../c10/c1045';
import { Component1046 } from '../c10/c1046';
import { Component1047 } from '../c10/c1047';

interface Item348<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode348 { Compact, Expanded, Hidden }

export interface Component348Props extends BaseProps {
  label?: string;
  initialMode?: Mode348;
  children?: ReactNode;
}

function computeItems348(seed: number, size: number): Item348[] {
  const items: Item348[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 48) % 997 });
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

export function Component348({ id, depth, className, onSelect, label = 'Component 348', initialMode = Mode348.Compact }: Component348Props) {
  const [mode, setMode] = useState<Mode348>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems348(48, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode348.Compact ? Mode348.Expanded : Mode348.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode348.Hidden) return null;

  return (
    <section className={classNames('component-348', className, mode === Mode348.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode348.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1045 id={id + '-1045'} depth={depth + 1} onSelect={onSelect} />
        <Component1046 id={id + '-1046'} depth={depth + 1} onSelect={onSelect} />
        <Component1047 id={id + '-1047'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
