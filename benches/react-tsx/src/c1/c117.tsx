import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component352 } from '../c3/c352';
import { Component353 } from '../c3/c353';
import { Component354 } from '../c3/c354';

interface Item117<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode117 { Compact, Expanded, Hidden }

export interface Component117Props extends BaseProps {
  label?: string;
  initialMode?: Mode117;
  children?: ReactNode;
}

function computeItems117(seed: number, size: number): Item117[] {
  const items: Item117[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 93) % 997 });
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

export function Component117({ id, depth, className, onSelect, label = 'Component 117', initialMode = Mode117.Compact }: Component117Props) {
  const [mode, setMode] = useState<Mode117>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems117(93, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode117.Compact ? Mode117.Expanded : Mode117.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode117.Hidden) return null;

  return (
    <section className={classNames('component-117', className, mode === Mode117.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode117.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component352 id={id + '-352'} depth={depth + 1} onSelect={onSelect} />
        <Component353 id={id + '-353'} depth={depth + 1} onSelect={onSelect} />
        <Component354 id={id + '-354'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
